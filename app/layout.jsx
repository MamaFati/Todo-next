import '@/assets/styles/globals.css';
import Navbar from '@/components/Navbar'
 
const MainLoyout = ({children})=> {
  return ( 
    <html>
      <body>
         <Navbar/>
        {children}
      </body>
    </html>
   );
}
 
export default MainLoyout;