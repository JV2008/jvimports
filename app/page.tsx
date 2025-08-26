import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">

      <nav>

      </nav>
      

      <div className="relative w-full h-64">
        <Image
          src="/banner.png"
          alt="banner"
          fill
          className="cover m-2"
        />
      </div>

      <h1 className="text-7xl font-extrabold text-center text-black-100" >Sobre Nós</h1>
      
      <h2 className="text-5xl font-extrabold text-center text-black-100">Estilo que Respira, Atitude que Move.</h2>
      
  

      <p className="text-3xl font-normal text-left text-black-100 justify-start " >Na nossa loja,
         unimos o melhor dos dois mundos: a performance do tecido dry-fit com a autenticidade da moda streetwear. 
        Mais do que vestir, acreditamos em expressar — seu estilo, sua energia, sua identidade.</p>

      <p className="text-3xl font-normal text-left text-black-100 height-100">
        Criamos peças pensadas para quem está sempre em movimento — seja na rua, na academia ou na rotina urbana.
         Conforto, respirabilidade e design se encontram em cada detalhe, 
         oferecendo roupas que acompanham o seu ritmo sem abrir mão da atitude.
         </p>

      <p className="text-3xl font-normal text-left text-black-100 height-100">
        Somos uma marca para quem vive o agora, com estilo, funcionalidade e personalidade. 
        Aqui, o look tem propósito: é livre, versátil e feito para durar.
        </p>
      

      <Image
        src="/run.jpg"
        width={1300}
        height={1500}
        alt="coral"
        className="m-2"
      />


    </div>
  );
}
