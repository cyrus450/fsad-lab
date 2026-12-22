import { createRoot } from 'react-dom/client';
import './index.css';
import ResumeHeader from './ResumeCreate/Resume_Header';
import PersonalInfo from './ResumeCreate/Resume_Person_Info';
import Education from './ResumeCreate/Educational';

createRoot(document.getElementById('root')).render(<><ResumeHeader /><PersonalInfo /><Education /></>);
