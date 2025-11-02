import '@/assets/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
 
const MainLoyout = ({children})=> {
  return ( 
    <html>
      <body>
         <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
   );
}
 
export default MainLoyout;