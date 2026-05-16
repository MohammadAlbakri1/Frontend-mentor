export default function Shopping() {
return (


<div className="bg-white rounded-xl max-w-sm flex flex-col lg:flex-row shadow-lg">
  <img src="images/image-product-mobile.jpg"  alt="product image" className="block lg:hidden w-full rounded-t-xl" />
  <img src="images/image-product-desktop.jpg" alt="product image" className="hidden lg:block w-full rounded-t-xl max-w-2xs" />
  <div className="flex flex-col  gap-3 p-6">
    <p className="uppercase tracking-widest text-xs text-gray-400 font-sans">P e r f u m e</p>
    <h1 className="text-slate-900 font-fraunces font-bold text-3xl leading-tight">Gabrielle Essence Eau De Parfum</h1>
    <p className="text-slate-500 text-sm leading-relaxed">A floral, solar and voluptuous interpretation composed by Olivier Polge, Perfumer-Creator for the House of CHANEL.</p>
    <div className="flex items-center gap-4">
      <span className="text-[hsl(158,36%,37%)] font-fraunces font-bold text-3xl">$149.99</span>
      <span className="text-slate-400 text-sm line-through">$169.99</span>
    </div>
    <button className="bg-[hsl(158,36%,37%)] hover:bg-[hsl(158,36%,27%)] text-white rounded-lg w-full p-3 font-bold font-sans flex items-center justify-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16"><path fill="currentColor" d="M14.117 10.185H3.108l.09.74h10.24l-.072.592H3.028L1.715 2.518H.5v-.592h1.715l.143 1.185H14.5l-1.006 7.074ZM5.5 13.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm6 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/></svg>
      Add to Cart
    </button>
  </div>
</div>



)}
