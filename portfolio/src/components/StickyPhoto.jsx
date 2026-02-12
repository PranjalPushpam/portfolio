import './StickyPhoto.css'
import profilePhoto from '../assets/profilephoto.png'

function StickyPhoto() {
    return (
        <div className="static-photo">
            <div className="photo-frame">
                <img src={profilePhoto} alt="Pranjal Pushpam" />
            </div>
        </div>
    )
}

export default StickyPhoto
