import './App.css';
import { Heading1 } from './headings/headings';
import { Flower } from './imageComponent/image';
import SkillTable from './tableComponents/tableComp';
import {UnOrderedList} from './listComponents/listComponent'
import {Button1} from './buttonComponent/buttonComponent'
function App() {
    return (
        <div class='body'>
            <Heading1/>
            <Flower/>
            <Button1 />
            <SkillTable/>
            <UnOrderedList />
            <UnOrderedList />
            <UnOrderedList />
            <UnOrderedList />
        </div>
    );
}

export default App;
