import {
Bell
} from "lucide-react";


export default function Navbar(){


return (

<header className="
h-20
bg-white
border-b
flex
items-center
justify-between
px-8
ml-64
">


<div>

<p className="text-xs text-gray-400">
Semua Lokasi Parkir
</p>

<h3 className="font-semibold">
PPS - Jakarta
</h3>

</div>



<div className="
flex
items-center
gap-6
">


<Bell 
size={20}
className="text-gray-500"
/>


<div className="
flex
items-center
gap-3
">


<div className="
w-9
h-9
rounded-full
bg-sky-500
text-white
flex
items-center
justify-center
">

S

</div>


<span>
Superadmin
</span>


</div>


</div>


</header>

)

}