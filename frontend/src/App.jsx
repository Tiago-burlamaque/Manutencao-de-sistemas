import React from 'react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion';


function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)


  // Variáveis de animação
  const modalVariants = {
    hidden: {
      y: '100%',
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 300,
        duration: 0.6,
      },
    },
    exit: {
      y: '100%',
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: { opacity: 0 },
  };

  // Efeito para fechar com ESC e bloquear scroll
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      
    } catch (error) {
      
    }
  }
  return (
    <section className='flex'>
      <div className='h-screen w-full bg-black'>
        <header className='w-full h-50 inline-flex items-center justify-center text-9xl text-white'>
          <h1 className='poppins-bold'>Hotel</h1>
        </header>
        <main className='h-120 w-full inline-flex flex-col items-center justify-center gap-2 p-5 text-white'>
          <h1 className='poppins-semibold uppercase text-5xl'>lorem</h1>

          <h2 className='poppins-extralight text-2xl text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus iste, voluptate sapiente placeat ipsam facere molestias saepe? Autem harum repellat suscipit delectus dignissimos tenetur consequatur. Nulla sunt illo error quidem.</h2>
        </main>

        <div className='w-full border border-neutral-200' />

        <footer className='w-full h-44 text-white inline-flex flex-col items-center justify-center'>
          Direitos reservados para Hotel 2026
        </footer>
      </div>
      <div className='h-screen bg-neutral-300 w-full'>
        <header className='poppins-extrabold text-8xl w-full h-50 items-center inline-flex justify-center'>
          <h1>Login</h1>
        </header>

        <form className='flex-col inline-flex w-full h-116 items-center justify-center gap-4' onSubmit={handleLogin}>

          <label htmlFor="email" className='poppins-bold text-3xl'>Email</label>
          <input type="email" className='poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300' />


          <label htmlFor="senha" className='poppins-bold text-3xl'>Senha</label>
          <input type="password" className='poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300' />

          <button className=' border py-2 border-2 rounded-2xl text-4xl w-100 cursor-pointer hover:bg-black hover:text-neutral-300 transition duration-300 hover:shadow hover:shadow-black hover:shadow-2xl hover:border-black'>Entrar</button>
        </form>
        <div className='w-full h-1 inline-flex items-center justify-center'>
          <div className='w-full border shadow shadow-2xl shadow-black' />
          <h2 className='absolute text-3xl  p-3 rounded-full shadow shadow-black shadow-2xl '>OU</h2>
        </div>
        <footer className='h-50 w-full items-center justify-center inline-flex'>
          <motion.button className='poppins-bold text-2xl hover:underline hover:underline-offset-8 cursor-pointer' onClick={() => setIsModalOpen(true)}>Cadastre-se</motion.button>
        </footer>
      </div>
      {/* Overlay + Modal */}
      <AnimatePresence mode="wait">
        {isModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
              onClick={() => setIsModalOpen(false)}
            />

            {/* Modal Slide Up */}
            <motion.div
              key="modal"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-30 left-4 right-4 z-50 max-w-sm mx-auto sm:max-w-lg sm:bottom-12 sm:left-8 sm:right-8"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0.95, rotateX: 10 }}
                animate={{ scale: 1, rotateX: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
              >
                {/* Header */}
                <div className="p-7 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl font-black text-black  leading-tight"
                      >
                        Nova conta
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-600 mt-2 font-medium"
                      >
                        Crie sua conta
                      </motion.p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsModalOpen(false)}
                      className="p-3 ml-4 hover:bg-gray-100 rounded-2xl transition-all duration-200 flex-shrink-0"
                    >
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </motion.button>
                  </div>
                </div>

                {/* Body */}
                <div className="p-8 space-y-6">


                  {/* Inputs com animação */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className='gap-4 inline-flex flex-col justify-center w-full i'
                    onSubmit={handleRegister}
                  >
                    <label className="block text-sm font-semibold text-gray-700">
                      Nome
                    </label>
                    <input
                      type="text"
                      placeholder="Digite seu nome..."
                      className="poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300 w-full"
                    />
                    <label className="block text-sm font-semibold text-gray-700 ">
                      Email
                    </label>
                    <input

                      placeholder="Digite seu email..."
                      className="poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300 w-full"
                    />

                    <label htmlFor="senha">Senha</label>
                    <input
                      type="password"
                      placeholder="Digite sua senha..."
                      className="poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300 w-full" />

                    <label htmlFor="confirmarSenha">Confirmar senha</label>
                    <input
                      type="password"
                      placeholder="Digite sua senha novamente..."
                      className="poppins-extralight border border-2 w-100 p-2 rounded focus:outline focus:outline-blue-500 focus:outline-4 transition duration-300 w-full" />
                  </motion.div>
                </div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="p-8 pt-0 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-purple-50/50 rounded-b-3xl backdrop-blur-sm"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsModalOpen(false)}
                      className="px-8 py-4 cursor-pointer text-gray-700 font-bold bg-white/80 border-2 border-gray-200 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl  transition-all duration-300"
                    >
                      Cancelar
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 cursor-pointer hover:bg-black hover:text-white hover:shadow hover:shadow-black hover:shadow-2xl px-8 py-4 font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                      type='submit'
                    >
                      Cadastrar
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}

export default App
