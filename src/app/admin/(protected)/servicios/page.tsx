import {ResourceManager} from '@/components/admin/resource-manager';
export default function Page(){return <><span className="eyebrow">Gestión de contenido</span><h2 style={{fontSize:'2rem',letterSpacing:'-.04em'}}>Servicios</h2><ResourceManager resource="services" label="Servicios" canCreate={true}/></>}
