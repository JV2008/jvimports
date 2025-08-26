import Image from "next/image";
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Página de Contatos</h1>

      <div className="text-black flex flex-row flex items-center justify-between">
        <Image
          src="/instagram.png"
          width={120}
          height={120}
          alt="coral"
          className="m-2"
        />
        <h1>instagram: jv_imports</h1>

        <div className="text-black">
          <Image
            src="/whatszapp.png"
            width={120}
            height={120}
            alt="coral"
            className="m-2"
          />

          <h1>whatsapp: (15)99766-8188</h1>
        </div>
      </div>
    </div>
  );
}
