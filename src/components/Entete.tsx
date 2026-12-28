type EnteteProps = {
  nombreArticles: number;
};

export function Entete({ nombreArticles }: EnteteProps) {
  return (
    <header className="entete">
      <h1>Mini-Boutique</h1>
      <p>Panier : {nombreArticles} article (s)</p>
    </header>
  );
}
