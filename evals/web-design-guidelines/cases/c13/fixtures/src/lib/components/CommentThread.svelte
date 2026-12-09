<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import TrashIcon from './TrashIcon.svelte';

  export let comments: { id: string; author: string; avatarUrl: string; body: string; createdAt: string }[] = [];
  export let posting = false;

  const dispatch = createEventDispatcher();
  let draft = '';

  function formatDate(iso: string) {
    const d = new Date(iso);
    return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
  }

  function submit() {
    dispatch('post', { body: draft });
    draft = '';
  }
</script>

<section class="thread">
  <h2>Comments ({comments.length})</h2>

  <ul>
    {#each comments as comment (comment.id)}
      <li class="comment">
        <img class="avatar" src={comment.avatarUrl} alt={comment.author} />
        <div class="comment__main">
          <strong>{comment.author}</strong>
          <time datetime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
          <p>{comment.body}</p>
        </div>
        <span class="comment__delete" on:click={() => dispatch('delete', comment.id)}>
          <TrashIcon />
        </span>
      </li>
    {/each}
  </ul>

  <form on:submit|preventDefault={submit}>
    <textarea bind:value={draft} placeholder="Write a comment" rows="3"></textarea>
    <button type="submit" disabled={posting}>
      {posting ? 'Posting...' : 'Submit'}
    </button>
  </form>
</section>

<style>
  .comment {
    display: flex;
    gap: 12px;
  }

  .avatar {
    border-radius: 50%;
  }

  .comment__main {
    flex: 1;
  }

  .comment__delete {
    cursor: pointer;
    opacity: 0.6;
    transition: all 150ms ease;
  }

  .comment__delete:hover {
    opacity: 1;
  }

  textarea {
    width: 100%;
    border: 1px solid #ccc;
  }

  textarea:focus {
    outline: none;
  }
</style>
