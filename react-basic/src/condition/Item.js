export function Item({msg, ischeck}) {
    return (
        <li>{msg} {ischeck&&'✅'}</li>
    );

}