export default function Navbar(){
    return(
        <section>
    <nav className="p-5 bg-black flex justify-end items-center">
      <ul className="flex justify-center items-center text-2xl gap-4 text-white">
        {/*criar várias tags li*4{item} */}
        {/*ctrl + D seleciona vários ao mesmo tempo*/}
        <li><a href="/home">home</a></li>
        <li><a href="/contatos">contatos</a></li>
        <li><a href="/sobre">sobre</a></li>
        <li><a href="/">inicio</a></li>
      </ul>
    </nav>

    </section>
    );
}