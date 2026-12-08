import { getImageUrl } from '../utils/url.js'

export default function Profile(
    {
        h2Title,
        imageId,
        imageAlt
    }
) {
    // const imageSrc = getImageUrl(person)
    return (
        <section className="profile">
            <h2>{h2Title}</h2>
            <img
                className="avatar"
                src={getImageUrl(imageId)}
                alt={imageAlt}
                width={70}
                height={70}
            />
            <ul>
                <li>
                    <b>Profession: </b>
                    physicist and chemist
                </li>
                <li>
                    <b>Awards: 4 </b>
                    (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)
                </li>
                <li>
                    <b>Discovered: </b>
                    polonium (chemical element)
                </li>
            </ul>
        </section>
    );
}
