import React, {useContext, useState} from 'react'
import withAuth from '../utils/withAuth';
import "../App.css"
import IconButton, { Button, TextField } from "@mui/material"
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';


function HomeComponent() {
    const {addToUserHistory} = useContext(AuthContext)
    let navigate = useNavigate();
    const[meetingCode, setMeetingCode] = useState(0);
    let handleJoinVideoCall = async()=>{
        await addToUserHistory(meetingCode);
        navigate(`/${meetingCode}`)
    }

  return (
    <>
        <div className="navBar">
            <div style={{display:"flex", alignItems:"center"}}>
                <h3>Apna VideoCall</h3>

            </div>
            <div style={{display:"flex", alignItems:"center"}}>
                <IconButton onClick={()=>{navigate('/history')}}>
                    <RestoreIcon/>
                    <p>History</p>
                </IconButton>
                <Button onClick={()=>{
                    localStorage.removeItem("token");
                    navigate('/auth')
                }}>LogOut</Button>
                
            </div>
        </div>

        <div className="meetContainer">
            <div className="leftPanel">
                <div>
                    <h2>Providing quality video call just like quality education</h2>
                    <div style={{display:'flex', gap:'10px'}}>
                        <TextField onChange={(e=>setMeetingCode(e.target.value))} id="outlined-basic" label="Meeting Code" variant="outlined" />
                        <Button onClick={handleJoinVideoCall} variant="contained">Join Call</Button>
                    </div>

                </div>
            </div>
            <div className="rightPanel">
                <img srcSet='/logo3.png' alt=""/>
            </div>
        </div>
    </>
  )
}


export default withAuth(HomeComponent);

