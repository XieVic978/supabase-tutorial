"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase-client";

function App() {
  const [newProfile, setNewProfiles] = useState({
    title: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from("tasks").insert(newProfile);

    if (error) {
      console.log("Error : ", error.message);
    } else {
      console.log("Sucess!");
    }
    setNewProfiles({ title: "", description: "" });
  };

  return (
    <div>
      <h2>Claim Your Handle</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Handle"
          value={newProfile.title}
          onChange={(e) =>
            setNewProfiles({ ...newProfile, title: e.target.value })
          }
        />
        <button type="submit">Claim Handle</button>
      </form>
    </div>
  );
}

export default App;
