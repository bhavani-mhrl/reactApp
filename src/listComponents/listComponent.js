export const OrderedList=()=>{
    return(
        <ol>
            <ListItem />
        </ol>
    );
}
export const UnOrderedList=()=>{
    return(
        <ul>
            <ListItem />
        </ul>
    );
}

const ListItem=()=>{
    return(
        <>
            <li>Apple</li>
            <li>Banana</li>
            <li>Cat</li>
        </>
    );
}