import Common "common";

module {
  /// Which catalog item a reservation is for.
  public type ReservationItem = {
    #flavor : Common.Id;
    #box : Common.Id;
  };

  /// Lifecycle status of a reservation order.
  public type ReservationStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  /// A reservation order submitted by a customer.
  public type Reservation = {
    id : Common.Id;
    customerName : Text;
    phone : Text;
    item : ReservationItem;
    quantity : Nat;
    deliveryDate : Text;
    notes : ?Text;
    createdAt : Common.Timestamp;
    status : ReservationStatus;
  };

  /// Input accepted when creating a reservation order.
  public type CreateReservationRequest = {
    customerName : Text;
    phone : Text;
    item : ReservationItem;
    quantity : Nat;
    deliveryDate : Text;
    notes : ?Text;
  };

  /// Typed validation failures returned by the create endpoint.
  public type ReservationError = {
    #emptyName;
    #emptyPhone;
    #invalidQuantity;
    #invalidDeliveryDate;
    #deliveryTooSoon;
    #unknownItem;
  };
};
