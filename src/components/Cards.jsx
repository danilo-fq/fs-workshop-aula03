import React, { useState } from 'react'
import { useEffect } from 'react';

export const Cards = () => {
  const [data, setData] = useState([]);

  useEffect( () => {
    const consumoAPI = async () => {
      const response = await fetch("https://valorant-api.com/v1/agents");
      const data = await response.json();
      setData(data.data);
      console.log(data.data);
    }

    consumoAPI();
  }, []);

  return (
    <div>
      {data.map( (agente) => {
        return (
          <div key={agente.uuid}>
            <h3>{agente.displayName}</h3>
            <img width={"100px"} src={agente.displayIcon} alt={`${agente.displayName} - image`} />
            <p style={{ width: "250px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{agente.description}</p>
          </div>
        )
      })}
    </div>
  )
}
