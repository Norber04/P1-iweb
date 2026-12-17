import logo from "./assets/logo.png";

function Header() {
  return (
    <>
      <header>
        <div id="micabecera">
          <img src={logo} className="milogo" />
          <h3 id="mensaje">
            Bienvenido a la página de Norberto de los Rios Gutierrez
          </h3>
        </div>
      </header>
    </>
  );
}

export default Header;
