import '@/assets/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
 
const MainLoyout = ({children})=> {
  return ( 
    <html>
      <body  className="min-h-screen flex flex-col">
         <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
   );
}
 
export default MainLoyout;