import Image from 'next/image';

export default function Hero() {
  return (
    <section className='bg-black h-screen flex '>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row'>
        {/* ESQUERDA (texto) */}
        <div className='w-full lg:w-1/2'>
          <h1 className='GolosText font-bold leading-tight text-white md:text-9xl'>
            No Pain
            <br />
            No Gain
      
          </h1>

          <p className='mt-4 text-gray-600'>
            Descubra o poder do treino inteligente e alcance seus objetivos de fitness com nosso aplicativo de treino personalizado. Transforme seu corpo e sua vida hoje mesmo!
          </p>

          {/* Botões */}
          <div className='mt-6 flex gap-4'>
            <button className='rounded-lg bg-green-300 px-9 py-4 font-semibold text-white hover:opacity-90'>
              Saiba mais
            </button>

            <button className='rounded-lg bg-gray-800 px-9 py-4 font-semibold text-white hover:opacity-100'>
              planos
            </button>
          </div>
        </div>

        {/* DIREITA (imagem estilo card) */}
        <div className='relative flex w-full justify-center lg:w-1/2'>
          <div className='relative flex h-[320px] w-[260px] items-center justify-center md:w-[1000px]'>
        

            {/* imagem */}
            <Image
              src={'/Hero.png'}
              alt='Produto em destaque'
              className='relative z-10 w-[1000px] object-contain'
              priority
              width={200}
              height={200}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
