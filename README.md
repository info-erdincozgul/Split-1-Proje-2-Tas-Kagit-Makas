# Taş-Kağıt-Makas Oyunu
## Proje Hakkında
Bu proje, geleneksel Taş-Kağıt-Makas oyununun JavaScript ile basit bir uygulamasıdır. Kullanıcının seçimi ile bilgisayarın rastgele seçimi karşılaştırılır ve oyunun sonucu (kazanan, kaybeden veya beraberlik) belirlenir.
## Nasıl Çalıştırılır?
  1. Bu projeyi bilgisayarınıza indirin.
  2. index.js (veya ana JavaScript dosyanızın adı) dosyasını bir metin düzenleyici (örneğin, VS Code) ile açın.
  3. Oyun fonksiyonunu çağırmak için tasKagitMakas() fonksiyonuna 'taş', 'kağıt' veya 'makas' değerlerinden birini argüman olarak verin. Örneğin:
  ```
  JavaScript
  console.log(tasKagitMakas('taş'));    // Taş seçimiyle oyunu oynar
  console.log(tasKagitMakas('kağıt'));  // Kağıt seçimiyle oyunu oynar
  console.log(tasKagitMakas('makas'));  // Makas seçimiyle oyunu oynar
  ```
  4. Kodu çalıştırmak için:
  Node.js ile: Bilgisayarınızda Node.js yüklüyse, dosyanın olduğu klasörde komut istemcisini (CMD veya Terminal) açın ve node index.js yazıp Enter'a basın.

Oyunun sonucu (kimin kazandığı veya beraberlik) konsola yazdırılacaktır.

## Örnek Çıktılar
Aşağıdaki gibi çeşitli çıktılar alabilirsiniz (bilgisayarın rastgele seçimine göre değişir):

  * Beraberlik örneği:
  ```
    Senin seçimin: taş. Bilgisayarın seçimi: taş. Beraberlik!
  ```
  * Kazanma örneği:
  ```
    Senin seçimin: kağıt. Bilgisayarın seçimi: taş. Kazandın!
  ```
  * Kaybetme örneği:
  ```
    Senin seçimin: makas. Bilgisayarın seçimi: taş. Kaybettin!
  ```

## Kazanımlar
  - Fonksiyon Tanımlama ve Kullanımı
  - Değişkenler ve Veri Türleri
  - Koşullu Mantık (if-else if-else yapıları)
  - Rastgele Sayı Üretimi
  - Operatör Karşılaştırmaları