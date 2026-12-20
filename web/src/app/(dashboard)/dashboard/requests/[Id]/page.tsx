import React from "react";

const RequestDetails = async({ params }: { params: Promise<{ Id: string }> }) => {
    const {Id} = await params
  return (
    <div>
        <p>request Page:{Id}</p>
    </div>
  )
};

export default RequestDetails;
