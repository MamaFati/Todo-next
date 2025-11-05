export {default} from 'next-auth/middleware'
export const config = {
   matcher: ['/tasks/add', '/tasks/add/:path*']  
};
 