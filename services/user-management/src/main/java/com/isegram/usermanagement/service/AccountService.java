package com.isegram.usermanagement.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.isegram.usermanagement.entity.Account;
import com.isegram.usermanagement.repository.AccountRepository;
import com.isegram.usermanagement.response.AccountResponse;

import jakarta.persistence.EntityExistsException;
import jakarta.persistence.EntityNotFoundException;

/*
 * The AccountService.java class encapsulates business logic and uses the repository (AccountRepository.java) for database interactions.
 * 
 */

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<AccountResponse> getAccounts() {

        List<Account> accounts = accountRepository.findAll();

        // Map each Account entity to an AccountResponse
        return accounts.stream()
                .map(account -> {
                    AccountResponse accountResponse = modelMapper.map(account, AccountResponse.class);

                    if (account.getProfile() != null) {
                        accountResponse.setProfileId(account.getProfile().getProfileId());
                    }

                    return accountResponse;
                })
                .collect(Collectors.toList());

    }

    public Optional<AccountResponse> getAccountById(int id) {

        // DB call
        Optional<Account> account = accountRepository.findById(id);

        // Map entity data to response
        Optional<AccountResponse> accountResponse = account.map(acc -> {

            AccountResponse intermediaryAccountResponse = modelMapper.map(acc, AccountResponse.class);

            if (acc.getProfile() != null) {
                intermediaryAccountResponse.setProfileId(acc.getProfile().getProfileId());
            }

            return intermediaryAccountResponse;
        });

        return accountResponse;
    }

    public Optional<AccountResponse> getAccountByEmail(String email) {

        Optional<Account> account = accountRepository.findByEmail(email);

        Optional<AccountResponse> accountResponse = account.map(acc -> {

            AccountResponse intermediaryAccountResponse = modelMapper.map(acc, AccountResponse.class);

            if (acc.getProfile() != null) {
                intermediaryAccountResponse.setProfileId(acc.getProfile().getProfileId());
            }

            return intermediaryAccountResponse;
        });

        return accountResponse;

    }

    //for activity pub
    public Optional<AccountResponse> getAccountByUsername(String username) {
        Account account = accountRepository.findByUsername(username);
        Optional<Account> optionalAccount = Optional.ofNullable(account);
    
        return optionalAccount.map(acc -> {
            AccountResponse accountResponse = modelMapper.map(acc, AccountResponse.class);
    
            if (acc.getProfile() != null) {
                accountResponse.setProfileId(acc.getProfile().getProfileId());
            }
    
            return accountResponse;
        });
    }
    
    public AccountResponse createAccount(Account newAccount) {

        if (accountRepository.existsByEmail(newAccount.getEmail())) {
            throw new EntityExistsException("An account with this email already exists");
        }

        newAccount.setCreatedAt(LocalDateTime.now());
        newAccount.setUpdatedAt(LocalDateTime.now());

        Account savedAccount = accountRepository.save(newAccount);

        return modelMapper.map(savedAccount, AccountResponse.class);
    }

    public AccountResponse updateAccountById(int id, Account newAccountDetails) {

        Account existingAccount = accountRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Account not found"));

        existingAccount.setUsername(newAccountDetails.getUsername());
        existingAccount.setEmail(newAccountDetails.getEmail());
        existingAccount.setRole(newAccountDetails.getRole());
        existingAccount.setUpdatedAt(LocalDateTime.now());

        Account updatedAccount = accountRepository.save(existingAccount);

        return modelMapper.map(updatedAccount, AccountResponse.class);
    }

    public void deleteAccountById(int id) {

        accountRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Account with ID " + id + " not found!"));

        accountRepository.deleteById(id);

    }
}
