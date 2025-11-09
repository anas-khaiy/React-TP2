import { useState } from "react";

function TexteDynamique() {
  const [clic, setClic] = useState(0);

  const handleClick = () => {
    setClic(clic + 1);
  };

  let message = "";
  if (clic === 0) message = "Cliquez pour commencer";
  else if (clic === 1) message = "Premier clic";
  else if (clic === 2) message = "Deuxième clic";
  else if (clic === 3) message = "Troisième clic";
  else message = `Vous avez cliqué ${clic} fois !`;

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleClick}>Cliquez ici</button>
    </div>
  );
}

export default TexteDynamique;
