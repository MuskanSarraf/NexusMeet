import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {


    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");


    const {addToUserHistory} = useContext(AuthContext);
    let handleJoinVideoCall = async () => {
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    return (
        <div className="homePage">
            <div className="navBar">
                <h2>NexusMeet</h2>
                <div className="navActions">
                    <IconButton onClick={() => navigate("/history")}>
                        <RestoreIcon />
                    </IconButton>
                    <p className="navText">History</p>
                    <Button className="logoutButton" variant="contained" onClick={() => {
                        localStorage.removeItem("token")
                        navigate("/auth")
                    }}>
                        Logout
                    </Button>
                </div>
            </div>

            <div className="meetContainer">
                <div className="leftPanel">
                    <div className="heroSection">
                        <h2 className="heroTitle">Connect instantly with secure and easy video meetings.</h2>
                        <p className="heroDescription">Enter a meeting code to join a call or create one with your friends. NexusMeet is built for fast, reliable connections with a clean interface.</p>

                        <div className="ctaCard">
                            <TextField
                                className="meetingInput"
                                onChange={e => setMeetingCode(e.target.value)}
                                id="outlined-basic"
                                label="Meeting Code"
                                variant="outlined"
                            />
                            <Button
                                onClick={handleJoinVideoCall}
                                variant='contained'
                                disabled={!meetingCode.trim()}
                            >
                                Join
                            </Button>
                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <div className="heroImage">
                        <img srcSet='/logo3.png' alt="NexusMeet UI preview" />
                    </div>
                </div>
            </div>
        </div>
    )
}


export default withAuth(HomeComponent)