import Link from 'next/link';
export default function NotFound(){return <section className="not-found"><h1>404</h1><h2>This path has wandered away.</h2><p style={{color:'#69736e',marginBottom:'28px'}}>The page you are looking for does not exist or may have moved.</p><Link className="button button-dark" href="/">Return Home</Link></section>}
