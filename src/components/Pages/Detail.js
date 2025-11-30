import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DetailHeader from './DetailHeader';

const Detail = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "https://6918702421a96359487009b4.mockapi.io/books/" + id);
        xhr.setRequestHeader("content-type", "application/json");
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                const res = JSON.parse(xhr.response);
                setBook(res);
            } else {
                console.log(xhr.status, xhr.statusText);
            }
        };
    }, [id]);

    if (!book) {
        return <div className="container mt-5">Loading...</div>;
    }

    return (
        <>
            <DetailHeader title={book.name}/>
            <div className="container mt-4">
                <div className="card">
                    <div className="card-header">
                        <h5>{book.name} detail (ID: {book.id})</h5>
                    </div>
                    <div className="card-body">
                        <h3 className="card-title mb-3">{book.name}</h3>
                        <p className="card-text"><strong>Author:</strong> {book.author}</p>
                        <p className="card-text"><strong>Publisher:</strong> {book.publisher}</p>
                        <p className="card-text"><strong>Theme:</strong> {book.theme}</p>
                        <p className="card-text"><strong>Year:</strong> {book.year}</p>
                        <p className="card-text"><strong>Started:</strong> {book.started}</p>
                        <p className="card-text"><strong>Priority:</strong> {book.priority}</p>
                        
                        <div className="mt-4">
                            <Link to="/list" className="btn btn-secondary me-2">목록으로</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Detail;