import React, { useEffect, useState } from 'react';
import { fetchSermons } from '../services/api';

const Sermons = () => {
    const [sermons, setSermons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getSermons = async () => {
            try {
                const data = await fetchSermons();
                setSermons(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getSermons();
    }, []);

    if (loading) return <div>Loading sermons...</div>;
    if (error) return <div>Error fetching sermons: {error}</div>;

    return (
        <div>
            <h2>Sermons</h2>
            <ul>
                {sermons.map((sermon) => (
                    <li key={sermon.id}>
                        <h3>{sermon.title}</h3>
                        <p>{sermon.description}</p>
                        <p><strong>Date:</strong> {new Date(sermon.date).toLocaleDateString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sermons;