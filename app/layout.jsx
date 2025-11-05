import '@/assets/styles/globals.css';
import Navbar from '@/components/Navbar';
import AuthPovider from '@/components/authProvider';
import Footer from '@/components/Footer';
 
const MainLoyout = ({children})=> {
  return ( 
    <AuthPovider>
      <html>
      <body  className="min-h-screen flex flex-col">
         <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
    </AuthPovider>
  
   );
}
 
export default MainLoyout;