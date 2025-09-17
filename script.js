// Ganti nomor WhatsApp sesuai kebutuhan
const nomorWA = "6281385725471";

function pesan(namaProduk, harga) {
  const pesan = `Halo, saya ingin pesan ${namaProduk} dengan harga Rp ${harga.toLocaleString()}`;
  const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}
