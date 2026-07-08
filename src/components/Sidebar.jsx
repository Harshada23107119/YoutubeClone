import React from 'react'
import Style from '../css/Sidebar.module.css'
import {
  House,
  SquarePlay,
  PanelLeftOpen,
  CircleUserRound,
  History
} from "lucide-react";


const Sidebar = ({ toggle }) => {
    console.log("Sidebar toggle:", toggle);
  return (
<aside className={`${Style.sidebar} ${!toggle ? Style.hide : ""}`}>
            <button >
        <House size={22} color="#ff0000" />
        <span>Home</span>
        </button>

        <button>
        <SquarePlay size={22} color="#ff0000" />
        <span>Shorts</span>
        </button>

        <button>
        <PanelLeftOpen size={22} color="#ff0000" />
        <span>Subscription</span>
        </button>

        <button>
        <CircleUserRound size={22} color="#ff0000" />
        <span>Profile</span>
        </button>

        <button>
        <History size={22} color="#ff0000" />
        <span>History</span>
        </button>
    </aside>
  )
}

export default Sidebar