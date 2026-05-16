import Menu from "./Menu";
function Header() {
  return (
    <header id="top">
		<div className="wrapper">
			<h1 class="logo"><a href="#">Chase</a></h1> 
            <Menu/>
		</div>
	</header>
  )
}
export default Header;