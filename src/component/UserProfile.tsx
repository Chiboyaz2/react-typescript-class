import React, { useState } from 'react'

const UserProfile = () => {
    const [username, setUsername] = useState<string  | null>(null)

    return (
        <div>
            {username ? (
                <p> Welcome, {username}!</p>
            ): (
                <p>
                    No username found 
                </p>
            )
        }
        </div>
    ) 
}

export default UserProfile
