// autocompletion
// import { $, $$, expect, driver } from "wdio/@globals"; //wdio v9 +

describe("iOS MVC TODO APP", () => {
  it("Craete a  ToDo App", async () => {
    // create todo list
    await $('//*[@name="Create list"]').click();
    await $('//*[@value="List Name"]').addValue("ritika");
    await $("~Create").click();
    await expect(await $("ritika")).toBeExisting();

    // craete todo item
    await $("~ritika").click();
    await $('//*[@value="Create item"]').click();
    await $('//*[@value="Title"]').addValue("Skin care");
    // await $("//*[@value='Due']").click();
    // await $("~23 May 2026").click();
    // await $('~"Done"]').click();
    await $("~Create").click();

    // assertion
    await expect($("~Skin care")).toBeExisting();
  });
});
