export default function DetailHeader(props) {
    return(
        <>
        <div className="div_header">
            <div className="container header">
                <h1>{props.title}</h1>
            </div>
        </div>

        <hr id="hr_index"/>
        </>
    );
}