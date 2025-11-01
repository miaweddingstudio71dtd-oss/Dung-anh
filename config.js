/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Mạnh Dũng",
  brideName: " Lan Anh",

  weddingDate: "11/13/2025  10:00:00",
  location: " Thôn cầu bến xã đức giang huyện yên dũng tỉnh bắc giang (cũ)",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/HqGW1pHaJgyQPv6r6",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4694.248361501788!2d106.5340101!3d20.5496085!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314a095610f69e13%3A0xbc77b25441ef2888!2zVHLDoCBCw7RpLCBUaOG7pXkgTGnDqm4!5e1!3m2!1svi!2s!4v1761981048856!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/eMj_1hUyCPo",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g13.jpg"},
	{src:"assets/g15.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Mạnh Dũng",
      parents: "Bố: Nguyễn Công Uẩn<br>Mẹ: Phạm Hà Chung",
      address: "Địa chỉ: Trà bôi  xã thái Thụy tỉnh Hưng yên"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Lan Anh",
      parents: "Bố: Phạm Văn Minh<br>Mẹ: Biện Thị Tư  ",
      address: "Địa chỉ: Đồng ngư -song liễu -bắc ninh"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "PHAM THI LAN ANH", info: "Chân thành cảm ơn !"}
  ],
};
