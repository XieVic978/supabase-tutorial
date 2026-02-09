import Image from "next/image";
import Link from "next/link";
import {supabase} from '../lib/supabase-client'

export default function Home() {
  const setNewView  =  async() => {
    const { data, error } = await supabase
    .from('views')
    .insert({
      name: 'random name'
    })

    //if (data) console.log(data)
    if (error) console.log(error)

  };


  setNewView()



  return (
    <main>
      <h1>Hello World</h1>
      <Link href="/users">Users</Link>
      <div className="button-container">
        <input type="text " placeholder="Enter Email" />
        <button>Enter</button>
      </div>
    </main>
  )
}