export function Ul({arr}) {
    const lis = arr.map(item => <li>{item}</li>)
    return (
        <ul>
            {lis}
        </ul>
    )
}