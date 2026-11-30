import AccessControl "mo:caffeineai-authorization/access-control";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

module {
  type ReservationItem = {
    #flavor : Nat;
    #box : Nat;
  };

  type ReservationStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  type Reservation = {
    id : Nat;
    customerName : Text;
    phone : Text;
    item : ReservationItem;
    quantity : Nat;
    deliveryDate : Text;
    notes : ?Text;
    createdAt : Int;
    status : ReservationStatus;
  };

  public type OldActor = {};

  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    reservations : Map.Map<Nat, Reservation>;
    reservationOwners : Map.Map<Nat, Principal>;
    reservationState : { var nextReservationId : Nat };
  };

  public func migration(_ : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      reservations = Map.empty();
      reservationOwners = Map.empty();
      reservationState = { var nextReservationId = 0 };
    };
  };
};
