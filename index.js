function tasKagitMakas(kullanici) {
  /* kodlar buraya */
  const bilgisayar = Math.floor(Math.random() * 3);
  if (bilgisayar === 0) {
    // taş
    if (kullanici === 'taş') {
      return 'Senin seçimin: taş. Bilgisayarın seçimi: taş. Beraberlik!';
    } else if (kullanici === 'makas') {
      return 'Senin seçimin: makas. Bilgisayarın seçimi: taş. Kaybettin!';
    } else if (kullanici === 'kağıt') {
      return 'Senin seçimin: kağıt. Bilgisayarın seçimi: taş. Kazandın!';
    }
  } else if (bilgisayar === 1) {
    // kağıt
    if (kullanici === 'kağıt') {
      return 'Senin seçimin: kağıt. Bilgisayarın seçimi: kağıt. Beraberlik!';
    } else if (kullanici === 'makas') {
      return 'Senin seçimin: makas. Bilgisayarın seçimi: kağıt. Kazandın!';
    } else if (kullanici === 'taş') {
      return 'Senin seçimin: taş. Bilgisayarın seçimi: kağıt. Kaybettin!';
    }
  } // makas
  else {
    if (kullanici === 'makas') {
      return 'Senin seçimin: makas. Bilgisayarın seçimi: makas. Beraberlik!';
    } else if (kullanici === 'kağıt') {
      return 'Senin seçimin: kağıt. Bilgisayarın seçimi: makas. Kaybettin!';
    } else if (kullanici === 'taş') {
      return 'Senin seçimin: taş. Bilgisayarın seçimi: makas. Kazandın!';
    }
  }
}

// console.log(tasKagitMakas('taş'));
// console.log(tasKagitMakas('kağıt'));
// console.log(tasKagitMakas('makas'));