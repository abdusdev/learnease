import test from "node:test";
import assert from "node:assert/strict";
import { lessonVideo } from "./lessonVideo.js";

test("YouTube watch and short links become non-autoplay embeds", () => {
  for (const lectureUrl of ["https://www.youtube.com/watch?v=abcDEF_12-3&t=60", "https://youtu.be/abcDEF_12-3?si=share"]) {
    const video = lessonVideo({ lectureUrl }, "Java");
    assert.equal(video.embed, "https://www.youtube-nocookie.com/embed/abcDEF_12-3?autoplay=0&rel=0");
    assert.equal(video.external, "https://www.youtube.com/watch?v=abcDEF_12-3");
    assert.equal(video.isSearch, false);
  }
});

test("missing, malformed and unsafe links use an encoded YouTube search without an embed", () => {
  for (const lectureUrl of [undefined, "not-a-url", "javascript:alert(1)", "https://youtube.com.evil.test/watch?v=abcDEF_12-3", "https://www.youtube.com/watch?v=missing"]) {
    const video = lessonVideo({ lectureUrl, lectureTitle: "Input & output" }, "C++");
    assert.equal(video.embed, null);
    assert.equal(video.isSearch, true);
    assert.equal(new URL(video.external).hostname, "www.youtube.com");
    assert.equal(new URL(video.external).searchParams.get("search_query"), "C++ Input & output");
  }
});
