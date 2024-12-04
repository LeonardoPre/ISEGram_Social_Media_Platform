package com.isegram.post_management.mappers;

public interface Mapper<A,B> {

    B mapTo(A a);

    A mapFrom(B b);

}