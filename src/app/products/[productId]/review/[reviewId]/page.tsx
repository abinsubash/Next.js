export default async function reviewDetails({params}:{params:Promise<{productId:string,reviewId:string}>}){
    const {productId,reviewId} =await params
    return (

        <h1>
            This is the productId:{productId} , and This is The reviewId : {reviewId}</h1>
    )
}