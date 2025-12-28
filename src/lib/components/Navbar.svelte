<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';

  import { SignOut } from '@auth/sveltekit/components';
  import {
    Avatar,
    Dropdown,
    DropdownGroup,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavBrand,
    NavHamburger,
    NavLi,
    NavUl,
  } from 'flowbite-svelte';

  const userInfo = $derived(page.data.session?.user);
</script>

<Navbar>
  <NavBrand href={resolve('/')}>
    <span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white"
      >ToyProject</span
    >
  </NavBrand>
  <div class="flex items-center md:order-2">
    <Avatar
      id="avatar-menu"
      src={userInfo?.image ? userInfo.image : ''}
      href={!userInfo ? '/auth/signin' : ''}
    />
    <NavHamburger />
  </div>

  {#if userInfo}
    <Dropdown placement="bottom" triggeredBy="#avatar-menu">
      <DropdownHeader>
        <span class="block text-sm">{userInfo?.name}</span>
        <span class="block truncate text-sm font-medium">{userInfo?.email}</span>
      </DropdownHeader>
      <DropdownGroup>
        <DropdownItem>Dashboard</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
        <DropdownItem>Earnings</DropdownItem>
      </DropdownGroup>

      <DropdownHeader>
        <SignOut signOutPage="auth?/signOut" options={{ redirect: true }}>
          {#snippet submitButton()}
            <span>Sign Out</span>
          {/snippet}
        </SignOut></DropdownHeader
      >
    </Dropdown>
  {/if}

  <NavUl>
    <NavLi href={resolve('/')}>Home</NavLi>
    <NavLi href={resolve('/authenticated/testForm')}>Form</NavLi>
  </NavUl>
</Navbar>
