import React from 'react';

const AdminRequestPage = async({
  params,
}: {
  params: Promise<{ Id: string }>;
}) => {
    const { Id } = await params;

    return (
        <div>
            <h1>Id: {Id}</h1>
        </div>
    );
};

export default AdminRequestPage;