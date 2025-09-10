const avatar_path = {
    남성: "public/avatar/남자.png", 
    여성: "public/avatar/여자.png",
    교복: "public/avatar/교복상의.png",
    교복조끼: "public/avatar/교복조끼상의.png",
    AnA동잠: "public/avatar/동잠상의.png",
    멜빵바지: "public/avatar/멜빵바지상의.png",
    멜빵치마: "public/avatar/멜빵치마상의.png",
    무지개맨투맨: "public/avatar/무지개맨투맨상의.png",
    산타: "public/avatar/산타상의.png",
    교복바지: "public/avatar/교복하의남.png",
    교복치마: "public/avatar/교복하의여.png",
    교복조끼바지: "public/avatar/교복조끼하의남.png",
    교복조끼치마: "public/avatar/교복조끼하의여.png",
    산타바지: "public/avatar/산타하의.png",
    청바지: "public/avatar/청바지하의.png",
}
export const typechecker = (type: string) => {
    // console.log(type.replace(/\s+/g, ""));
    return avatar_path[type.replace(/\s+/g, "") as keyof typeof avatar_path] ?? undefined;
}