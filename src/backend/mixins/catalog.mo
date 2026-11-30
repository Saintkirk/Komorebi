import Types "../types/catalog";
import Order "mo:core/Order";

mixin () {
  // Static catalog content: five 90 g vegetable preparations and a small set of
  // gift boxes. Kept as transient constants (no stable state) so the composition
  // root can include this mixin without any state wiring.
  transient let flavors : [Types.Flavor] = [
    {
      id = 1;
      name = "Beterraga y Cacao";
      slug = "matcha-y-yuzu";
      weightGrams = 90;
      ingredients = "Beterraga asada, cacao, almendra, mantequilla, huevo, azúcar";
      description = "Un bocado terroso y profundo: beterraga asada y cacao sobre una base de almendra.";
      imageRef = "/assets/flavors/matcha-yuzu.jpg";
      displayOrder = 1;
    },
    {
      id = 2;
      name = "Zapallo y Canela";
      slug = "frutos-rojos-y-rosas";
      weightGrams = 90;
      ingredients = "Zapallo asado, canela, nuez, mantequilla, huevo, azúcar";
      description = "Cálido y sedoso: zapallo asado con canela y nuez en un bocado reconfortante.";
      imageRef = "/assets/flavors/frutos-rojos-rosas.jpg";
      displayOrder = 2;
    },
    {
      id = 3;
      name = "Zanahoria y Naranja";
      slug = "citricos-y-amapola";
      weightGrams = 90;
      ingredients = "Zanahoria, naranja, almendra, mantequilla, huevo, azúcar";
      description = "Fresco y especiado: zanahoria y naranja en un bocado luminoso y aromático.";
      imageRef = "/assets/flavors/citricos-amapola.jpg";
      displayOrder = 3;
    },
    {
      id = 4;
      name = "Espinaca y Limón";
      slug = "chocolate-y-avellana";
      weightGrams = 90;
      ingredients = "Espinaca, limón, almendra, mantequilla, huevo, azúcar";
      description = "Verde y luminoso: espinaca y limón en un bocado fresco y delicado.";
      imageRef = "/assets/flavors/chocolate-avellana.jpg";
      displayOrder = 4;
    },
    {
      id = 5;
      name = "Remolacha y Frambuesa";
      slug = "pistacho-y-frambuesa";
      weightGrams = 90;
      ingredients = "Remolacha, frambuesa, almendra, mantequilla, huevo, azúcar";
      description = "Vibrante y ácido: remolacha y frambuesa en un equilibrio intenso y elegante.";
      imageRef = "/assets/flavors/pistacho-frambuesa.jpg";
      displayOrder = 5;
    },
  ];

  transient let giftBoxes : [Types.GiftBox] = [
    {
      id = 1;
      name = "Box Degustación";
      description = "Una selección para descubrir los cinco sabores de verdura en una sola caja.";
      contents = "5 porciones de 90 g: Beterraga y Cacao, Zapallo y Canela, Zanahoria y Naranja, Espinaca y Limón, Remolacha y Frambuesa";
      imageRef = "/assets/boxes/degustacion.jpg";
      displayOrder = 1;
    },
    {
      id = 2;
      name = "Box Botánico";
      description = "Elegante, botánica y hecha para sorprender.";
      contents = "9 porciones de 90 g con los sabores de verdura de temporada de la casa";
      imageRef = "/assets/boxes/botanico.jpg";
      displayOrder = 2;
    },
    {
      id = 3;
      name = "Box Celebración";
      description = "El regalo generoso para compartir en una ocasión especial.";
      contents = "15 porciones de 90 g surtidas entre los cinco sabores de verdura";
      imageRef = "/assets/boxes/celebracion.jpg";
      displayOrder = 3;
    },
  ];

  func byOrder(a : { displayOrder : Nat }, b : { displayOrder : Nat }) : Order.Order {
    if (a.displayOrder < b.displayOrder) { #less }
    else if (a.displayOrder > b.displayOrder) { #greater }
    else { #equal };
  };

  /// All flavors in display order.
  public query func listFlavors() : async [Types.Flavor] {
    flavors.sort(byOrder);
  };

  /// A single flavor looked up by its slug.
  public query func getFlavorBySlug(slug : Text) : async ?Types.Flavor {
    flavors.find(func f = f.slug == slug);
  };

  /// All gift boxes in display order.
  public query func listGiftBoxes() : async [Types.GiftBox] {
    giftBoxes.sort(byOrder);
  };
};
