import Char "mo:core/Char";
import Int "mo:core/Int";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/reservations";
import Common "../types/common";

mixin (
  reservations : Map.Map<Common.Id, Types.Reservation>,
  reservationOwners : Map.Map<Common.Id, Principal>,
  reservationState : { var nextReservationId : Nat },
) {
  // Known catalog item ids (flavors 1..5, gift boxes 1..3).
  func isKnownItem(item : Types.ReservationItem) : Bool {
    switch (item) {
      case (#flavor(id)) { id >= 1 and id <= 5 };
      case (#box(id)) { id >= 1 and id <= 3 };
    };
  };

  // Parses a `YYYY-MM-DD` date into days since the Unix epoch (UTC).
  func parseDateDays(text : Text) : ?Int {
    let parts = text.split(#char '-').toArray();
    if (parts.size() != 3) { return null };
    let yearText = parts[0];
    let monthText = parts[1];
    let dayText = parts[2];
    if (yearText.size() != 4 or monthText.size() != 2 or dayText.size() != 2) {
      return null;
    };
    let ?year = yearText.toInt() else return null;
    let ?month = monthText.toInt() else return null;
    let ?day = dayText.toInt() else return null;
    if (year < 1970 or month < 1 or month > 12 or day < 1 or day > 31) {
      return null;
    };
    // Days from civil (Howard Hinnant's algorithm).
    let y = if (month <= 2) { year - 1 } else { year };
    let era = (if (y >= 0) { y } else { y - 399 }) / 400;
    let yoe = y - era * 400;
    let mp = if (month > 2) { month - 3 } else { month + 9 };
    let doy = (153 * mp + 2) / 5 + day - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    ?(era * 146097 + doe - 719468);
  };

  public shared ({ caller }) func createReservation(
    request : Types.CreateReservationRequest
  ) : async { #ok : Types.Reservation; #err : Types.ReservationError } {
    let trimmedName = request.customerName.trim(#predicate(Char.isWhitespace));
    if (trimmedName.size() == 0) {
      return #err(#emptyName);
    };
    let trimmedPhone = request.phone.trim(#predicate(Char.isWhitespace));
    if (trimmedPhone.size() == 0) {
      return #err(#emptyPhone);
    };
    // validation continues
    if (request.quantity == 0) {
      return #err(#invalidQuantity);
    };
    if (not isKnownItem(request.item)) {
      return #err(#unknownItem);
    };
    let ?deliveryDays = parseDateDays(request.deliveryDate) else {
      return #err(#invalidDeliveryDate);
    };
    // Minimum lead time: 24 hours ahead in local time (UTC-3, Santiago).
    // The form validates against the local calendar date of `now + 24h`, so the
    // server compares the requested date against that same local day.
    let now = Time.now();
    let leadNanos : Int = 86_400_000_000_000;
    let localOffsetNanos : Int = -10_800_000_000_000;
    let minLocalDays = (now + leadNanos + localOffsetNanos) / 86_400_000_000_000;
    if (deliveryDays < minLocalDays) {
      return #err(#deliveryTooSoon);
    };
    let id = reservationState.nextReservationId;
    reservationState.nextReservationId := id + 1;
    let reservation : Types.Reservation = {
      id;
      customerName = request.customerName;
      phone = request.phone;
      item = request.item;
      quantity = request.quantity;
      deliveryDate = request.deliveryDate;
      notes = request.notes;
      createdAt = now;
      status = #pending;
    };
    reservations.add(id, reservation);
    reservationOwners.add(id, caller);
    #ok(reservation);
  };

  public query ({ caller }) func listMyReservations() : async [Types.Reservation] {
    let mine = reservations.values().filter(func(r) {
      switch (reservationOwners.get(r.id)) {
        case (?owner) { owner.equal(caller) };
        case null { false };
      };
    }).toArray();
    mine.sort(func(a, b) = Nat.compare(b.id, a.id));
  };
};
