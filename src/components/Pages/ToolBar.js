import { Link } from 'react-router-dom';

const ToolBar = () => {
    return(
        <>
            <div className="div_tools">
                <div className="container searchbar">
                    <form name="search" className="d-flex align-items-center gap-2">
                        <input type="text" className="form-control w-80" placeholder="search"/>
                        <button type="button" className="btn btn-outline-secondary">search</button>
                    </form>
                </div>

                <div className="container add">
                    <Link to="/update" className="btn btn-secondary">
                        리스트 수정
                    </Link>
                </div>
            </div>
        </>
    );
}

export default ToolBar;