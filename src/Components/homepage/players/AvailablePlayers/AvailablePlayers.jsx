import React from 'react';
import { FaFlag, FaUser } from "react-icons/fa";
import Card from '../../../Ui/Card';
const AvailablePlayers = ({players , setCoin, coin, setSelectedPlayers, selectedPlayers}) => {
  console.log(players, "players");
  return (
    <div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          {players.map((player, ind) =>{
        //console.log(player,'player')
         return (
       <Card
          key={ind}      
          player={player}
           setCoin={setCoin} 
           coin={coin}
           setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}>
           </Card>
         )
        })}
      </div>
    
{/*    <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
       <FaUser />
    Card Title
    </h2>

   <div className='flex justify-between gap-2 items-center'>
 <div className="flex items-center gap-2 text-gray-500">
  <FaFlag />
  <p>Bangladesh</p>
  </div>

    <div>
        <button className='btn'>Rounder</button>
    </div>
   </div>
     <div className="divider"></div>
     <h2 className='font-bold'>Rating</h2>
     <div className='flex justify-between gap-4 font-bold'>
      <p>Left-Hand-Bat</p>
      <p>Left-Hand-Bowl</p>
     </div>

    <div className="card-actions justify-between items-center">
      <p className='font-semibold'>Price: $1500000</p>
      <button className="btn">Choose Player</button>
    </div>
  </div>
</div> */}
    </div>
  );
};

export default AvailablePlayers;