import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import OQL "mo:caffeineai-oql";
import Expose "mo:caffeineai-oql/Expose";
import Entity "mo:caffeineai-oql/Entity";
import NatValue "mo:caffeineai-oql/NatValue";
import TextValue "mo:caffeineai-oql/TextValue";
import PrincipalValue "mo:caffeineai-oql/PrincipalValue";
import Common "types/common";
import ReservationTypes "types/reservations";
import CatalogMixin "mixins/catalog";
import OrdersMixin "mixins/orders";
import ApiDocMixin "mixins/api-doc";

actor {
  let accessControlState : AccessControl.AccessControlState;

  let reservations : Map.Map<Common.Id, ReservationTypes.Reservation>;
  let reservationOwners : Map.Map<Common.Id, Principal>;
  let reservationState : { var nextReservationId : Nat };

  include MixinAuthorization(accessControlState, null);
  include CatalogMixin();
  include OrdersMixin(reservations, reservationOwners, reservationState);

  // OQL row shape for a reservation: the stored record plus its owner principal
  // promoted from the parallel `reservationOwners` map.
  type ReservationRow = {
    id : Common.Id;
    owner : Principal;
    customerName : Text;
    phone : Text;
    item : Text;
    quantity : Nat;
    deliveryDate : Text;
    notes : ?Text;
    createdAt : Common.Timestamp;
    status : Text;
  };

  func reservationRows() : Iter.Iter<ReservationRow> {
    reservations.entries().map(
      func((id, r)) {
        {
          id;
          owner = reservationOwners.get(id) ?? Principal.fromText("aaaaa-aa");
          customerName = r.customerName;
          phone = r.phone;
          item = switch (r.item) {
            case (#flavor(fid)) { "flavor:" # fid.toText() };
            case (#box(bid)) { "box:" # bid.toText() };
          };
          quantity = r.quantity;
          deliveryDate = r.deliveryDate;
          notes = r.notes;
          createdAt = r.createdAt;
          status = switch (r.status) {
            case (#pending) { "pending" };
            case (#confirmed) { "confirmed" };
            case (#cancelled) { "cancelled" };
          };
        };
      }
    );
  };

  transient let samplePrincipal = Principal.fromText("aaaaa-aa");

  include Expose({
    entities = [
      OQL.Entity.manual<ReservationRow>(
        "reservation",
        reservationRows,
        "Reservation",
        "id",
      )
        .sample({
          id = 0;
          owner = samplePrincipal;
          customerName = "";
          phone = "";
          item = "flavor:1";
          quantity = 1;
          deliveryDate = "2026-01-01";
          notes = ?"";
          createdAt = 0;
          status = "pending";
        })
        .payload("id", func r = r.id)
        .payload("owner", func r = r.owner)
        .payload("customerName", func r = r.customerName)
        .payload("phone", func r = r.phone)
        .payload("item", func r = r.item)
        .payload("quantity", func r = r.quantity)
        .payload("deliveryDate", func r = r.deliveryDate)
        .payload("notes", func r = r.notes)
        .payload("createdAt", func r = r.createdAt)
        .payload("status", func r = r.status)
        .ownedBy("owner")
        .controllerOrScoped()
        .build(),
    ];
  });

  include ApiDocMixin();
};
