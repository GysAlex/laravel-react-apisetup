export function waitAndResolve(time)
{
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve()
        }, time);
    })
}
