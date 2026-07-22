function convertidorVocales() {
  let texto = "";
  while (texto === "") {
    texto = prompt("Ingrese un texto para convertir:");
    if (texto === "") {
      alert("ERROR: El texto no puede estar vacío.");
      console.log("ERROR: Se ingresó un texto vacío.");
    }
  }
  texto = texto.toUpperCase();
  texto = texto.replace(/A/g, "4");
  texto = texto.replace(/E/g, "3");
  texto = texto.replace(/I/g, "1");
  texto = texto.replace(/O/g, "0");
  texto = texto.replace(/U/g, "7");

  alert("Texto convertido: " + texto);
  console.log("Texto convertido:", texto);
}
convertidorVocales();