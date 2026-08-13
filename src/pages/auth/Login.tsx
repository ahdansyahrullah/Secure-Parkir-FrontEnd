import {useState} from "react";
import {
Eye,
EyeOff
} from "lucide-react";

import {
useNavigate
} from "react-router-dom";

import {
useAuth
} from "../../hooks/useAuth.ts";


export default function Login(){


const navigate = useNavigate();

const {login}=useAuth();


const [username,setUsername]=useState("");

const [password,setPassword]=useState("");

const [show,setShow]=useState(false);

const [error,setError]=useState("");



function submit(
e:React.FormEvent
){

e.preventDefault();


const result = login(
username,
password
);


if(result){

navigate("/dashboard");

}else{

setError(
"Username atau password salah"
);

}

}



return (

<div className="
min-h-screen
bg-[#0b1018]
flex
items-center
justify-center
">


<div className="w-[380px]">


<div className="
text-center
mb-10
">


<div className="
w-16
h-16
mx-auto
rounded-xl
bg-sky-500
flex
items-center
justify-center
">

<span className="
text-white
text-3xl
font-bold
">

P

</span>

</div>


<h1 className="
text-white
text-2xl
font-bold
mt-4
">

PPS

</h1>


<p className="
text-gray-400
">

Sistem Manajemen Parkir

</p>


</div>



<form onSubmit={submit}>


<label className="
text-gray-300
text-sm
">

USERNAME

</label>


<input

value={username}

onChange={
e=>setUsername(e.target.value)
}

placeholder="superadmin"

className="
w-full
mt-2
mb-5
bg-[#182334]
border
border-gray-700
rounded-lg
px-4
py-3
text-white
outline-none

"

/>



<label className="
text-gray-300
text-sm
">

PASSWORD

</label>


<div className="relative">


<input

type={
show?
"text":
"password"
}


value={password}


onChange={
e=>setPassword(e.target.value)
}


placeholder="••••••••"


className="
w-full
mt-2
bg-[#182334]
border
border-gray-700
rounded-lg
px-4
py-3
text-white
outline-none

"

/>


<button

type="button"

onClick={()=>
setShow(!show)
}

className="
absolute
right-4
top-4
text-gray-400
"

>


{
show?
<EyeOff size={18}/>
:
<Eye size={18}/>
}


</button>


</div>


{
error &&
<p className="
text-red-400
text-sm
mt-3
">

{error}

</p>
}



<button

className="
w-full
mt-6
py-3
rounded-lg
bg-sky-500
hover:bg-sky-400
text-white
font-semibold
"

>

Masuk

</button>


</form>



<p className="
text-center
text-gray-500
mt-10
text-sm
">

Demo: superadmin / admin123

</p>


</div>


</div>


)

}