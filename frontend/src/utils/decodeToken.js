export default function decodeToken(token) {
    try{
        const payload = token.split('.')[1];
        console.log("Decoded payload:", JSON.parse(atob(payload)));
        return JSON.parse(atob(payload));
    }
    catch (error) {
        console.error("Failed to decode token:", error);
        return null;
    }
}