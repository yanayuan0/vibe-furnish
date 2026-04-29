// Verified image helpers — all IDs checked for HTTP 200
const U = (id) =>
  `https://images.unsplash.com/photo-${id}?w=700&auto=format&fit=crop&q=80`;

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&dpr=1`;

// Style tags use a richer vocabulary so each aesthetic stays distinct:
// modern | minimalist | scandinavian | earthy | cozy | bohemian | glam
// industrial | japandi | mid-century | coastal | rustic

export const catalog = [
  // ── Sofas ────────────────────────────────────────────────────────────
  {
    id: "p001",
    name: "Andes Leather Sofa",
    price: 1299,
    retailer: "Article",
    color: "#7D6B5A",
    style: ["mid-century", "modern", "earthy"],
    category: "sofa",
    imageUrl: U("1555041469-a586c61ea9bc"), // green velvet sofa, single piece
  },
  {
    id: "p002",
    name: "Harmony Boucle Sofa",
    price: 999,
    retailer: "West Elm",
    color: "#C8BAA8",
    style: ["bohemian", "cozy", "earthy"],
    category: "sofa",
    imageUrl: P("4352247"), // white couch on wooden floor, clean single piece
  },
  {
    id: "p003",
    name: "ÄPPLARYD 3-Seat Sofa",
    price: 849,
    retailer: "IKEA",
    color: "#6E7A74",
    style: ["scandinavian", "minimalist"],
    category: "sofa",
    imageUrl: P("3757055"), // white couch on wooden floor, minimal
  },
  {
    id: "p013",
    name: "Kyoto Low-Profile Sofa",
    price: 1599,
    retailer: "CB2",
    color: "#A89880",
    style: ["japandi", "minimalist", "earthy"],
    category: "sofa",
    imageUrl: P("7561276"), // white sofa beside rubber tree, japandi aesthetic
  },
  // ── Chairs ───────────────────────────────────────────────────────────
  {
    id: "p004",
    name: "Rowan Accent Chair",
    price: 649,
    retailer: "CB2",
    color: "#C4A882",
    style: ["mid-century", "glam", "modern"],
    category: "chair",
    imageUrl: U("1586023492125-27b2c045efd7"), // accent chair, single piece
  },
  {
    id: "p005",
    name: "Haven Swivel Chair",
    price: 479,
    retailer: "Article",
    color: "#5E6E65",
    style: ["scandinavian", "cozy", "minimalist"],
    category: "chair",
    imageUrl: P("963486"), // wooden chair on white wall studio, isolated
  },
  {
    id: "p014",
    name: "Wabi Lounge Chair",
    price: 529,
    retailer: "West Elm",
    color: "#8C7B62",
    style: ["japandi", "earthy", "cozy"],
    category: "chair",
    imageUrl: P("30909748"), // minimalist wooden chair in dark studio, isolated
  },
  {
    id: "p019",
    name: "Pampas Rattan Chair",
    price: 389,
    retailer: "Target",
    color: "#B8965A",
    style: ["bohemian", "coastal", "rustic"],
    category: "chair",
    imageUrl: P("33953225"), // bohemian rattan chair on serene patio, single piece
  },
  // ── Tables ───────────────────────────────────────────────────────────
  {
    id: "p006",
    name: "Emmit Round Coffee Table",
    price: 349,
    retailer: "West Elm",
    color: "#8B6F52",
    style: ["mid-century", "earthy", "modern"],
    category: "table",
    imageUrl: U("1556909114-f6e7ad7d3136"), // round wood coffee table
  },
  {
    id: "p007",
    name: "LACK Side Table",
    price: 29,
    retailer: "IKEA",
    color: "#F0EDE8",
    style: ["minimalist", "scandinavian"],
    category: "table",
    imageUrl: P("6758630"), // round wood side table, minimal
  },
  {
    id: "p008",
    name: "Prism Smoked-Glass Table",
    price: 899,
    retailer: "CB2",
    color: "#3A3A3A",
    style: ["industrial", "glam", "modern"],
    category: "table",
    imageUrl: U("1549187774-b4e9b0445b41"), // modern dark table
  },
  {
    id: "p020",
    name: "Shou Sugi Ban Coffee Table",
    price: 749,
    retailer: "Article",
    color: "#4A3728",
    style: ["japandi", "rustic", "earthy"],
    category: "table",
    imageUrl: P("30484431"), // minimalist interior with wood table
  },
  // ── Rugs ─────────────────────────────────────────────────────────────
  {
    id: "p009",
    name: "Jute Braid Area Rug 8×10",
    price: 299,
    retailer: "Target",
    color: "#C9B89A",
    style: ["bohemian", "rustic", "earthy", "coastal"],
    category: "rug",
    imageUrl: U("1583847268964-b28dc8f51f92"), // jute rug texture
  },
  {
    id: "p010",
    name: "Moroccan Trellis Rug",
    price: 189,
    retailer: "Wayfair",
    color: "#D4C5B0",
    style: ["bohemian", "glam", "earthy"],
    category: "rug",
    imageUrl: P("6786958"), // carpet with floral print close-up
  },
  {
    id: "p015",
    name: "Oulu Flatweave Rug",
    price: 249,
    retailer: "West Elm",
    color: "#B8C4BC",
    style: ["scandinavian", "minimalist", "japandi"],
    category: "rug",
    imageUrl: U("1615874959474-d609969a20ed"), // flatweave rug
  },
  {
    id: "p021",
    name: "Vintage Overdyed Rug",
    price: 449,
    retailer: "Wayfair",
    color: "#8B4040",
    style: ["mid-century", "bohemian", "rustic"],
    category: "rug",
    imageUrl: P("7360990"), // vintage patterned rug
  },
  // ── Lamps ────────────────────────────────────────────────────────────
  {
    id: "p011",
    name: "Sculptural Ceramic Lamp",
    price: 149,
    retailer: "West Elm",
    color: "#C67B4F",
    style: ["mid-century", "earthy", "bohemian"],
    category: "lamp",
    imageUrl: U("1507473885765-e6ed057f782c"), // ceramic table lamp
  },
  {
    id: "p016",
    name: "Arco-Style Floor Lamp",
    price: 229,
    retailer: "CB2",
    color: "#C0C0B8",
    style: ["modern", "minimalist", "scandinavian"],
    category: "lamp",
    imageUrl: P("1112598"), // black metal lamp, single piece
  },
  // ── Decor ────────────────────────────────────────────────────────────
  {
    id: "p012",
    name: "Terracotta Vase Set",
    price: 49,
    retailer: "Target",
    color: "#B5603A",
    style: ["earthy", "japandi", "rustic", "bohemian"],
    category: "decor",
    imageUrl: U("1485955900006-10f4d324d411"), // terracotta vases
  },
  {
    id: "p017",
    name: "Travertine Bookend Set",
    price: 89,
    retailer: "CB2",
    color: "#D4C4A0",
    style: ["mid-century", "glam", "japandi"],
    category: "decor",
    imageUrl: U("1541123437800-1bb1317badc2"), // stone / travertine bookends
  },
  {
    id: "p018",
    name: "Rattan Wall Basket",
    price: 65,
    retailer: "Target",
    color: "#B8904A",
    style: ["bohemian", "coastal", "rustic", "earthy"],
    category: "decor",
    imageUrl: U("1600210491369-e753d80a41f3"), // rattan wall art / basket
  },
];

export const styleOptions = [
  "modern", "minimalist", "scandinavian", "earthy", "cozy",
  "bohemian", "glam", "industrial", "japandi", "mid-century",
  "coastal", "rustic",
];
