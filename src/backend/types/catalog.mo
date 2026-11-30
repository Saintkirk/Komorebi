import Common "common";

module {
  /// A single 90 g artisanal patisserie flavor.
  public type Flavor = {
    id : Common.Id;
    name : Text;
    slug : Text;
    weightGrams : Nat;
    ingredients : Text;
    description : Text;
    imageRef : Text;
    displayOrder : Nat;
  };

  /// A curated gift box of individual portions.
  public type GiftBox = {
    id : Common.Id;
    name : Text;
    description : Text;
    contents : Text;
    imageRef : Text;
    displayOrder : Nat;
  };
};
